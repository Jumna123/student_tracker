import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API='http://127.0.0.1:8000'

function App(){
  const [activities, setActivities] = useState([])
  const [summary, setSummary] = useState(null)
  const [name, setName] = useState('')
  const [activity, setActivity] = useState('')
  const [hours, setHours] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    fetchActivities()
    fetchSummary()
  }, [])


}