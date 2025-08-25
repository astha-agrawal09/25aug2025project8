import { useEffect, useState } from 'react'
import './App.css'
import Select from 'react-select'
import axios from 'axios'
import { BASE_URL } from './helper/Helper'

function App() {
  const [options, setOptions] = useState([])
  const [selectedOption, setSelectedOption] = useState(null) // 👈 keep selected value here

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/categories?populate=*`)
      .then((response) => {
        const data = response?.data?.data || []
        setOptions(
          data.map((cv) => ({
            value: cv.documentId,
            label: cv.name,
          }))
        )
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  const handleChange = (selected) => {
    setSelectedOption(selected) // 👈 updates state
    console.log("Selected:", selected)
  }

  return (
    <>
      <div className="row mt-5">
        <div className="col-5 offset-1">
          <Select
            options={options}
            value={selectedOption}      // 👈 ensures selected value stays visible
            onChange={handleChange}
            placeholder="Select Category"
          />
        </div>
      </div>

      {selectedOption && (
        <div className="mt-3">
          <strong>Selected Value:</strong> {selectedOption.label}
        </div>
      )}
    </>
  )
}

export default App
