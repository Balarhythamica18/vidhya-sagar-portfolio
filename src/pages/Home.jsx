import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Featurework from '../components/Featurework'
import Hobby from '../components/Hobby'


const Home = () => {
  return (
<div className="max-w-[1440px] mx-auto px-[120px] border-b bg-white rounded-b-[60px]"> 
 <Header />
 <main className="pt-[20px]">
  <Hero />
 
  <Featurework />
  <Hobby />
  </main>
</div>
  )
}

export default Home
