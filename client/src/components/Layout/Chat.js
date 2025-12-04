import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Segment, Icon } from "semantic-ui-react";
import ChatBot from "react-simple-chatbot";

function Chat() {
  

    
  
    const steps = [
      {
        id: 'Great',
        message: 'Hello, Welcome to our website',
        trigger: 'Ask Name'
      },
      {
        id: 'Ask Name',
        message: 'Please enter your name',
        trigger: 'waiting'
      },
      {
        id: 'waiting',
        user: true,
        trigger: 'Name'
      },
      {
        id: 'Name',
        message: 'Hi {previousValue}, Please select your issue',
        trigger: 'issues'
      },
      {
        id: 'issues',
        options: [
          { value: 'React', label: 'React', trigger: 'React' },
          { value: 'Angular', label: 'Angular', trigger: 'Angular' }
        ]
      },
      {
        id: 'React',
        message: 'Thanks for telling your react issue',
        end: true
      },
      {
        id: 'Angular',
        message: 'Thanks for telling your angular issue',
        end: true
      }
    ];
    
    return (
      <>
        floating={true}
        <Segment floated="right">
          <ChatBot steps={steps}/>
          </Segment>

          
        
      </>
    );
}

export default Chat;
