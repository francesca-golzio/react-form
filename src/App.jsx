const articleList = [
  {
    id: 0,
    title: 'La mente neurodivergente',
    article_content: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos aperiam non nisi facilis deleniti fugit sunt, similique natus eum dignissimos maiores architecto delectus necessitatibus magni iure quo. Iusto maiores veritatis, consequuntur sequi odio aperiam molestias provident eaque accusantium aspernatur a voluptates eligendi temporibus quasi non velit iste culpa dolore ratione quae omnis magni deleniti. Quod accusamus saepe distinctio. Quibusdam voluptatem minima, odit sunt asperiores beatae amet illo tempora officia. Soluta, incidunt non deleniti neque similique rem fugit eaque nesciunt porro quos optio ducimus natus dolor voluptas enim. Aliquam eveniet quidem voluptas quasi delectus dolore ullam esse optio nesciunt assumenda culpa sit, nostrum excepturi praesentium saepe temporibus a voluptate et nihil! Temporibus delectus, atque maxime exercitationem placeat similique nesciunt accusamus doloribus.'
  },
  {
    id: 1,
    title: 'Autismo e neurodivergenza',
    article_content: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos aperiam non nisi facilis deleniti fugit sunt, similique natus eum dignissimos maiores architecto delectus necessitatibus magni iure quo. Iusto maiores veritatis, consequuntur sequi odio aperiam molestias provident eaque accusantium aspernatur a voluptates eligendi temporibus quasi non velit iste culpa dolore ratione quae omnis magni deleniti. Quod accusamus saepe distinctio. Quibusdam voluptatem minima, odit sunt asperiores beatae amet illo tempora officia. Soluta, incidunt non deleniti neque similique rem fugit eaque nesciunt porro quos optio ducimus natus dolor voluptas enim. Aliquam eveniet quidem voluptas quasi delectus dolore ullam esse optio nesciunt assumenda culpa sit, nostrum excepturi praesentium saepe temporibus a voluptate et nihil! Temporibus delectus, atque maxime exercitationem placeat similique nesciunt accusamus doloribus.'
  },
  {
    id: 2,
    title: 'Autismo e sensorialità',
    article_content: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos aperiam non nisi facilis deleniti fugit sunt, similique natus eum dignissimos maiores architecto delectus necessitatibus magni iure quo. Iusto maiores veritatis, consequuntur sequi odio aperiam molestias provident eaque accusantium aspernatur a voluptates eligendi temporibus quasi non velit iste culpa dolore ratione quae omnis magni deleniti. Quod accusamus saepe distinctio. Quibusdam voluptatem minima, odit sunt asperiores beatae amet illo tempora officia. Soluta, incidunt non deleniti neque similique rem fugit eaque nesciunt porro quos optio ducimus natus dolor voluptas enim. Aliquam eveniet quidem voluptas quasi delectus dolore ullam esse optio nesciunt assumenda culpa sit, nostrum excepturi praesentium saepe temporibus a voluptate et nihil! Temporibus delectus, atque maxime exercitationem placeat similique nesciunt accusamus doloribus.'
  },
  {
    id: 3,
    title: 'Autismo e funzioni esecutive',
    article_content: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos aperiam non nisi facilis deleniti fugit sunt, similique natus eum dignissimos maiores architecto delectus necessitatibus magni iure quo. Iusto maiores veritatis, consequuntur sequi odio aperiam molestias provident eaque accusantium aspernatur a voluptates eligendi temporibus quasi non velit iste culpa dolore ratione quae omnis magni deleniti. Quod accusamus saepe distinctio. Quibusdam voluptatem minima, odit sunt asperiores beatae amet illo tempora officia. Soluta, incidunt non deleniti neque similique rem fugit eaque nesciunt porro quos optio ducimus natus dolor voluptas enim. Aliquam eveniet quidem voluptas quasi delectus dolore ullam esse optio nesciunt assumenda culpa sit, nostrum excepturi praesentium saepe temporibus a voluptate et nihil! Temporibus delectus, atque maxime exercitationem placeat similique nesciunt accusamus doloribus.'
  }
]

function App() {


  return (
    <>
      <ul>

        {articleList.map((post, id) => (
          <li key={id}>
            {post.title}
          </li>
        )
        )}

      </ul>



    </>
  )
}
export default App
