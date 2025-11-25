import React from 'react'
import {Button,Typography} from '@mui/material';
import Header from './components/Header';
import './App.css';
import CourseCard from './components/CourseCard';


const courseList=[
  {
    img:"https://images.prismic.io/loco-blogs/79328284-f97b-489f-924c-eb3b17e34b56_image2.png?auto=compress%2Cformat&rect=0%2C0%2C1999%2C1124&w=3840&fit=max",
    heading:"Fullstack MERN Engineering",
    description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ipsam officia numquam, aut eligendi harum ullam debitis animi dolorem et exercitationem earum, minima labore minus? Aut eius accusamus assumenda temporibus."
  },
  {
    img:"https://t4.ftcdn.net/jpg/02/92/83/57/360_F_292835773_oImixQGFKLpOPnjfsbesHyqdjOk5hsxL.jpg",
    heading:"Java Backend Engineering",
    description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ipsam officia numquam, aut eligendi harum ullam debitis animi dolorem et exercitationem earum, minima labore minus? Aut eius accusamus assumenda temporibus."
  },
  {
    img:"https://media.istockphoto.com/id/1867035079/photo/analytics-and-data-management-systems-business-analytics-and-data-management-systems-to-make.jpg?s=612x612&w=0&k=20&c=tFcJnBIWlkPhIumrPtkSJwFRNDMtdVfJ1CYbfUlx5fE=",
    heading:"Data analytics",
    description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ipsam officia numquam, aut eligendi harum ullam debitis animi dolorem et exercitationem earum, minima labore minus? Aut eius accusamus assumenda temporibus."
  }
]

const App = () => {

  return (
    <div>
      <Button color="warning">Hello Button</Button>
      <Header />

      <div style={{marginTop:"30px"}}>
      <Typography variant='h3' align='center'>
        Welcome to Acciojob
      </Typography>
      <Typography variant='body2' align='center'>
Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ipsam officia numquam, aut eligendi harum ullam debitis animi dolorem et exercitationem earum, minima labore minus? Aut eius accusamus assumenda temporibus.
      </Typography>
      </div>

      <Typography variant='h4' align='center' marginTop='30px'>
          Our amazing courses
        </Typography>

      <div style={{display:'flex', gap:'16px', flexWrap:'wrap', justifyContent:'center', marginTop:'20px',paddingBottom:'100px'}}>
        
        {courseList.map((course,index)=><CourseCard key={index} image={course.img} description={course.description} heading={course.heading} />)}
      </div>
      <footer>
        <Typography align='center'>
          Made with ♥️ by Vikash
        </Typography>
      </footer>

      
    </div>
  )
}

export default App