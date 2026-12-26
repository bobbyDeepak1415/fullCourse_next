'use client'

import { signUpSchema } from '@/app/schemas/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
 import { Controller, useForm } from 'react-hook-form'

const SignUpPage = () => {

  const form =useForm({

resolver:zodResolver(signUpSchema),
    defaultValues:{
      email:"",
      password:"",
      name:""

    }
  })



  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>Create an account to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
            <Controller name="name" control={form.control} render={({field,fieldState})=>(
              <Field>
                <FieldLabel>Full Name:</FieldLabel>
                <Input placeholder='john doe' {...field}/>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]}/>
                )}
              </Field>
            )}/>
            <Controller name="email" control={form.control} render={({field,fieldState})=>(
              <Field>
                <FieldLabel>Email:</FieldLabel>
                <Input type='email' placeholder='john1996@doe...' {...field}/>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]}/>
                )}
              </Field>
            )}/>
            <Controller name="password" control={form.control} render={({field,fieldState})=>(
              <Field>
                <FieldLabel>Password:</FieldLabel>
                <Input type='password' placeholder='*****' {...field}/>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]}/>
                )}
              </Field>
            )}/>
            <Button>Sign Up</Button>
          </FieldGroup>
          
        </form>
      </CardContent>
    </Card>
  )
}

export default SignUpPage





