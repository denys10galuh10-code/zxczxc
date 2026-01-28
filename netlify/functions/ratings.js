const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

exports.handler = async (event) => {
  try {
    if (event.httpMethod === 'GET') {
      const { movieId, userId } = event.queryStringParameters || {};
      
      if (!movieId || !userId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'movieId and userId required' })
        };
      }

      const { data, error } = await supabase
        .from('ratings')
        .select('*')
        .eq('movie_id', movieId)
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      return {
        statusCode: 200,
        body: JSON.stringify(data || null)
      };
    }

    if (event.httpMethod === 'POST') {
      const { movieId, userId, rating } = JSON.parse(event.body);

      if (!movieId || !userId || rating === undefined) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'Missing required fields' })
        };
      }

      // Проверяем существует ли оценка
      const { data: existingRating } = await supabase
        .from('ratings')
        .select('id')
        .eq('movie_id', movieId)
        .eq('user_id', userId)
        .single();

      let result;
      if (existingRating) {
        // Обновляем
        result = await supabase
          .from('ratings')
          .update({
            rating: rating,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingRating.id)
          .select();
      } else {
        // Создаем новую
        result = await supabase
          .from('ratings')
          .insert([
            {
              movie_id: movieId,
              user_id: userId,
              rating: rating,
              created_at: new Date().toISOString()
            }
          ])
          .select();
      }

      if (result.error) throw result.error;

      return {
        statusCode: 201,
        body: JSON.stringify(result.data[0])
      };
    }

    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
