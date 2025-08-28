import React from 'react';
import { useState, useEffect } from 'react';
import Typography from '@mui/material/Typography';

export default function FullFledged() {
    const [name,setName] = useStae('');
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
      <>
        <Typography variant="h4">Hello</Typography>
      </>  
    );
}