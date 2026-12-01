import React from 'react'
import { useSelector } from 'react-redux'


const AiAssistantPage = () => {
  const userSearchHome = useSelector(store => store.ai)



  return (

    <div>AiAssistantPage</div>
  )
}

export default AiAssistantPage