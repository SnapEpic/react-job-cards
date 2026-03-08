import React from 'react'

import Card from './components/Card'


const App = () => {
  const jobs = [
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP._YRByM7l5SCayIje5TRfuwHaHj?pid=Api&P=0&h=180",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.RbDmmt0F982-5AzJmXvXtAHaHa?pid=Api&P=0&h=180",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.HeFF21ERe5N_v3bc6nmQXAHaHa?pid=Api&P=0&h=180",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.D-0cHg9SG3-3AMJJHrExOgHaEK?pid=Api&P=0&h=180",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "California, USA"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?pid=Api&P=0&h=180",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.L25nAkdWuAnjd5zcJ3PbWAHaHa?pid=Api&P=0&h=180",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.r0RcOiajVMrSmC_NnHS-6wHaHa?pid=Api&P=0&h=180",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.Gh8k1gS5C-mc1W9h1Z3LSQHaEK?pid=Api&P=0&h=180",
    companyName: "Tesla",
    datePosted: "2 days ago",
    post: "Embedded Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.NYf46d8C4pkLk6-5zW0jIwHaHa?pid=Api&P=0&h=180",
    companyName: "Spotify",
    datePosted: "3 weeks ago",
    post: "Web Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Stockholm, Sweden"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.YLeheJp5UZzXnt8MQ6s0wAHaHa?pid=Api&P=0&h=180",
    companyName: "Adobe",
    datePosted: "8 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "San Jose, USA"
  }
];

  return (
    <div className='parent'>
      {jobs.map(function(elem,idx){
        return <div key={idx}>
          <Card company={elem.companyName} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} locat={elem.location} img={elem.brandLogo}/>
        </div>
      })}
    </div>
  )
}

export default App

