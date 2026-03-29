import { useState } from 'react';

function App() {
  const articleList = ['La mente neurodivergente', 'Autismo e neurodivergenza', 'Autismo e sensorialità', 'Autismo e funzioni esecutive']
  const [posts, setPosts] = useState(articleList);
  const [newPost, setNewPost] = useState('');

  const addPost = (e) => {
    e.preventDefault();
    setPosts([...posts, newPost]);
  }

  return (
    <>
      <form onSubmit={addPost}>
        <div>
          <input
            type="text"
            name="aggiungiPost"
            value={newPost}
            onChange={e => { setNewPost(e.target.value) }}
            placeholder='Scrivi il nuovo titolo' />
          <button type="submit">Aggiungi post</button>
        </div>
      </form>

      <ul>
        {posts.map((post) => {
          return (
            <li key={post}>{post}</li>
          )
        })}
      </ul>
    </>
  )
}
export default App
