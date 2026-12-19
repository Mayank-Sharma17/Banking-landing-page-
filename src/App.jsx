import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {
  const users = [
    {
      img: 'https://blog.adplayer.pro/wp-content/uploads/2024/05/In-app-Video-Advertising-in-2024_Pro-Tips-Best-Practices.jpg',
      color: '#4A6FFE',
      intro: 'Prime customers, that have accecss to bank credit and are satified with the current product',
      tag: 'Satisfied'
    },
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOQ84sVaTKH0f_Go8h1lFTKysS9_Ya17b9OqbJx8rXtn7y915ZvsEn5d1z&s=10',
      color: '#4A6FFE',
      intro: 'Prime customers, that have access to bank credit and are not satisfied with the current service',
      tag: 'Underserved'
    },
    {
      img: 'https://static.vecteezy.com/system/resources/previews/080/669/123/non_2x/unrecognizable-person-distracted-by-smartphone-while-sitting-with-open-laptop-on-sofa-free-photo.jpg',
      color: '#C8F55A',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credit',
      tag: 'Underbanked'
    }
  ]

  return (
    <div>
      <Section1 users={users}/>
      <Section2 />     
    </div>
  )
}

export default App
