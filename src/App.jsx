import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import About from './About.jsx'

function App() {
  const personalDetails = [
    { field: 'Name', value: 'DEEPIKA J' },
    { field: 'College Name', value: 'National Engineering College' },
    { field: 'Roll No', value: '2315039' },
    { field: 'Degree', value: 'B.Tech' },
    { field: 'Branch', value: 'Information Technology' },
    { field: 'Year', value: '3rd Year' },
    { field: 'Email', value: '2315039@nec.edu.in' },
  ];

  return (
    <Routes>
      <Route path="/" element={
        <>
          <nav className="navbar">
            <div className="nav-container">
              <h1 className="nav-title">Personal Details</h1>
              <ul className="nav-links">
                <li><Link to="/about">About Me</Link></li>
              </ul>
            </div>
          </nav>
          <div className="home-content">
            <table className="personal-table">
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {personalDetails.map((detail, index) => (
                  <tr key={index}>
                    <td>{detail.field}</td>
                    <td>{detail.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      } />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}


export default App
