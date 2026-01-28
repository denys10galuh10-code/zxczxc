const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

exports.handler = async (event) => {
  const { method } = event.httpMethod;
  
  try {
    if (event.httpMethod === 'GET') {
      const { movieId } = event.queryStringParameters || {};
      
      if (!movieId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'movieId required' })
        };
      }

      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('movie_id', movieId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return {
        statusCode: 200,
        body: JSON.stringify(data)
      };
    }

    if (event.httpMethod === 'POST') {
      const { movieId, userId, text, userName, avatar } = JSON.parse(event.body);

      if (!movieId || !userId || !text) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'Missing required fields' })
        };
      }

      const { data, error } = await supabase
        .from('comments')
        .insert([
          {
            movie_id: movieId,
            user_id: userId,
            text: text,
            user_name: userName,
            avatar: avatar,
            created_at: new Date().toISOString()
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
