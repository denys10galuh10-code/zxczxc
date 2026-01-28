const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

exports.handler = async (event) => {
  try {
    if (event.httpMethod === 'GET') {
      const { userId } = event.queryStringParameters || {};
      
      if (!userId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'userId required' })
        };
      }

      const { data, error } = await supabase
        .from('watch_history')
        .select('*')
        .eq('user_id', userId)
        .order('watched_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      return {
        statusCode: 200,
        body: JSON.stringify(data)
      };
    }

    if (event.httpMethod === 'POST') {
      const { userId, movieId } = JSON.parse(event.body);

      if (!userId || !movieId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'Missing required fields' })
        };
      }

      // Удаляем предыдущую запись этого фильма для этого пользователя
      await supabase
        .from('watch_history')
        .delete()
        .eq('user_id', userId)
        .eq('movie_id', movieId);

      // Добавляем новую запись
      const { data, error } = await supabase
        .from('watch_history')
        .insert([
          {
            user_id: userId,
            movie_id: movieId,
            watched_at: new Date().toISOString()
          }
        ])
        .select();

      if (error) throw error;

      return {
        statusCode: 201,
        body: JSON.stringify(data[0])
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
