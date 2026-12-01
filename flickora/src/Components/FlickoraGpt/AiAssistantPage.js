import React from 'react'
import { useSelector } from 'react-redux'
import lang from "../../utils/languageConstants"


const AiAssistantPage = () => {
  const userSearchHome = useSelector(store => store.ai)
  const pageLanguage = useSelector(store => store.userSetting?.userLanguage || 'en')
  const t = lang[pageLanguage] || lang.en

  return (

    <div>
        <div>
            <input placeholder={t.aiSearchPlaceholder} defaultValue={userSearchHome?.searchTerm || ''} />
            <button>{t.search}</button>

        </div>
        <div>

        </div>
        <div>

        </div>

        
    </div>
  )
}

export default AiAssistantPage