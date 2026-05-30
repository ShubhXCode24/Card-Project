import React from 'react'
import Card from './component/Card'


const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/15/cf/7f/15cf7f65d56e8fcf16fa08e45ceae81d.jpg",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$160/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/ae/1c/36/ae1c3688b4ffc81a4053031e4bc54ab0.jpg",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/89/61/31/8961313816abd158bb3beae2edf64f63.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$52/hr",
    location: "Chennai, India",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/1b/56/fd/1b56fd706cdbaa4646fd0472193d5005.jpg",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Cupertino, USA",
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "UI/UX Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Los Gatos, USA",
  },
  {
    brandLogo: "https://cdn.worldvectorlogo.com/logos/nvidia-7.svg",
    companyName: "NVIDIA",
    datePosted: "10 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Pune, India",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/9e/ab/c5/9eabc54fbe3cd7a6931695dcce52cc82.jpg",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "React UI Developer",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/2c/ea/3e/2cea3e7494f8f6f763216b708c21f4f2.jpg",
    companyName: "Uber",
    datePosted: "6 days ago",
    post: "Web Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/24/67/c8/2467c81db40d0804789bd02d0e743c2e.jpg",
    companyName: "Airbnb",
    datePosted: "1 month ago",
    post: "Frontend React Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Remote",
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/2a/62/c3/2a62c34e0d217a7aa14645ce114d84b3.jpg",
    companyName: "OpenAI",
    datePosted: "8 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$72/hr",
    location: "San Francisco, USA",
  },
  {
    brandLogo: "https://i.pinimg.com/736x/dc/0f/ed/dc0fed4d92ea0e86016b6a93298d4d31.jpg",
    companyName: "Accenture",
    datePosted: "4 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$57/hr",
    location: "Hyderabad, India",
  }
]; 

return (
  <div className='parent'>
      {jobOpenings.map(function(elem) {
        return <Card logo={elem.brandLogo} company={elem.companyName} postDate={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} price={elem.pay} loc={elem.location}/>
      })}
    </div>
  )
}

export default App
// export default jobOpenings;
