import { useState } from "react"
import MainHeader from "./tut/Header"
import Counter from "./tut/Counter";
import Toggle from "./tut/Toggle";
import Image from "./tut/Image";
import Event from "./tut/Event";
import NameChange from "./tut/NameChange";
// import User from "./tut/User";
import User from "./tut_2/User"
//import College from "./tut/College";
import College from "./tut_2/College";
import Student from "./tut/Student";
import Wrapper from "./tut_2/Wrapper";
import Input from "./tut_2/Input";
import Skills from "./tut_2/Skills";
import Radio from "./tut_2/Radio";
import Array from "./tut_2/Array";
import Clock from "./tut_2/Clock"

function Apple() {
  // const [counter, setCounter] = useState(0)

  const userObj = {
    name: "ronit Shrestha",
    email: "ronitstha17@gmail.com",
    age: 20
  };

  const userObj2 = {
    name: "Ron Shrestha",
    email: "ron@gmail.com",
    age: 28
  };

  const fruit = (name) => {
    alert("I love " + name);
  }

  let collegeList = ["WIT", "RTW", "GTA"]

  const [student, setStudent] = useState("Ronit Shrestha");
  const [color, setColor] = useState("green");

  const collegeData = [
    {
      name: "BCA",
      website: "www.BCA.com",
      student: [{
        name: "Ronit",
        age: "20"
      },
      {
        name: "Ro",
        age: "20"
      }
      ]
    },
    {
      name: "CBA",
      website: "www.CBA.com",
      student: [{
        name: "R",
        age: "204"
      },
      {
        name: "Rot",
        age: "204"
      }
      ]
    }
  ]
  return (
    <div>
      {/* <MainHeader /> */}
      {/* <Image /> */}
      <h1> Hello React User! </h1>

      {/* <Event />
      <br /> 
      <br /> */}

        




      {/* {
        collegeData.map((college, index) => (
          <div key={index}>
            <College college={college} />
          </div>
        ))
      } */}

      {/* <select onChange={(event)=>setColor(event.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="yellow">Yellow</option>
      </select>

      <Clock color={color} /> */}

      {/* <Array /> */}
      {/* <Radio /> */}
      {/* <Skills /> */}
      {/* <Input /> */}

      {/* <Wrapper> 
        <h1> Hello World! </h1>
      </Wrapper> */}

      {/* <User name="Ronit Bahadur Shrestha" />
      <User name="Ronit Kumar Shrestha" /> */}

      {/* {student && <Student name={student} />}
      <button onClick={()=>setStudent("Ronitttt")}> Update Student </button> */}

      {/* <College collegeName={collegeList} />
      <User user={userObj} />
      <User user={userObj2} /> */}

      {/* <NameChange /> */}
      {/* <Counter /> */}
      {/* <Toggle /> */}


      {/* <h1> {userObj.name} {userObj.age} </h1>
      <button onClick={() => fruit("Apple")}> Apple </button>
      <button onClick={() => fruit("Banana")}> Banana </button> */}
      {/* <h1> Counter Val: {counter} </h1> 
      <button onClick={() => setCounter(counter + 1)}> Count </button>*/}
    </div>
  )
}

// This is component 
function Footer() {
  return (
    <h1> Footer </h1>
  )
}
// This is another component
function Nav() {
  return (
    <h1> Nav Bar </h1>
  )
}

export default Apple