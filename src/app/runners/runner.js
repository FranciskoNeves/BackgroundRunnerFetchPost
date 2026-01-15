// Make a fetch request to the randomuser API and return first user
addEventListener('fetchTest', async (resolve, reject, args) => {
  try {
    const res = await fetch('https://randomuser.me/api/');
    if (!res.ok) {
      throw new Error('Could not fetch user');
    }
    const result = await res.json();
    resolve(result['results'][0]);
  } catch (err) {
    console.error(err);
    reject(err);
  }
});

// Make a fetch request to the randomuser API and reutrn first user
addEventListener('fetchPOSTTest', async (resolve, reject, args) => {
  try {
    const res = await fetch('https://reqbin.com/echo/post/json', {
      method: 'POST',
      headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({ "id": 78912 })
    });
    const result = await res.json();
    console.log(await res.json());
    
    resolve(result);
  } catch (err) {

  }
});