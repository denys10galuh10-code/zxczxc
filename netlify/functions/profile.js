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
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      return {
        statusCode: 200,
        body: JSON.stringify(data || null)
      };
    }

    if (event.httpMethod === 'POST') {
      const { userId, nickname, avatar } = JSON.parse(event.body);

      if (!userId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'userId required' })
        };
      }

      // Проверяем существует ли профиль
      const { data: existingProfile } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('user_id', userId)
        .single();

      let result;
      if (existingProfile) {
        // Обновляем
        result = await supabase
          .from('user_profiles')
          .update({
            nickname: nickname,
            avatar: avatar,
            updated_at: new Date().toISOString()
          })
          .eq('user_id', userId)
          .select();
      } else {
        // Создаем новый
        result = await supabase
          .from('user_profiles')
          .insert([
            {
              user_id: userId,
              nickname: nickname,
              avatar: avatar,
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
