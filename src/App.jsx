import React, { useState } from 'react'
import './App.css'
import UseStateHook from './components/useStateHook'
import UseEffectHook from './components/UseEffectHook'
import UseMemoHook from './components/UseMemoHook'
import UseCallbackHook from './components/UseCallbackHook'
import UseContextHook from './components/UseContextHook'
import UseRefHook from './components/UseRefHook'
import Props from './components/Props'
import PropsLiftingToParent from './components/PropsLiftingToParent'
import ConditionalRendering from './components/ConditionalRendering'
import Practice from './components/Practice'
import UseReducerHook from './components/UseReducerHook'
import B from './components/B'
import FetchPractice from './components/FetchPractice';
import Counter from './components/Counter';
import InteractionPractice from './components/InteractionPractice';
import InteractionPractice2 from './components/InteractionPractice2';
import InteractionPractice3 from './components/InteractionPractice3';
import InteractionPractice4 from './components/InteractionPractice4';
import FullFledged from './components/FullFledged'

function App() {
  const name={
    fname: "Ajitesh",
    lname:"Madhu"
  };

  const [message, setMessage] = useState('');

  const handleMessage = (newMessage) => {
    setMessage(newMessage);
  };

  return (
    <div>
      <h1>React Sandbox</h1>
      {/* <UseStateHook />
      <UseEffectHook />
      <UseMemoHook />
      <UseCallbackHook />
      <UseContextHook />
      <UseRefHook />
      <Props props={{ name }} />
      <p>Message received from child: <strong>{message}</strong></p>
      <PropsLiftingToParent onSendMessage={handleMessageChange} />
      <ConditionalRendering /> */}
      {/* <Practice />
      <UseReducerHook /> */}
      {/* <B sendMessage={ handleMessage }/>

      <span>{ message }</span> */}

      {/* <FetchPractice /> */}
      <Counter />
      <InteractionPractice />
      <InteractionPractice2 />
      <InteractionPractice3 />
      <InteractionPractice4 props={{uname:"Ajitesh", age:12}}/>
      <FullFledged />
    </div>
  )
}

export default App;
