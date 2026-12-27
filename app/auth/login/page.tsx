import { loginSchema } from '@/app/schemas/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'

const LoginPage = () => {


    const form =useForm({
    
    resolver:zodResolver(loginSchema),
        defaultValues:{
          email:"",
          password:"",
          
    
        }
      })

  return (
      <Card>
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>Create an account to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className='gap-y-4'>
            <Controller name="name" control={form.control} render={({field,fieldState})=>(
              <Field>
                <FieldLabel>Full Name:</FieldLabel>
                <Input aria-invalid={fieldState.invalid} placeholder='john doe' {...field}/>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]}/>
                )}
              </Field>
            )}/>
            <Controller name="email" control={form.control} render={({field,fieldState})=>(
              <Field>
                <FieldLabel>Email:</FieldLabel>
                <Input aria-invalid={fieldState.invalid} type='email' placeholder='john1996@doe...' {...field}/>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]}/>
                )}
              </Field>
            )}/>
            <Controller name="password" control={form.control} render={({field,fieldState})=>(
              <Field>
                <FieldLabel>Password:</FieldLabel>
                <Input aria-invalid={fieldState.invalid} type='password' placeholder='*****' {...field}/>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]}/>
                )}
              </Field>
            )}/>
            <Button type='submit'>Sign Up</Button>
          </FieldGroup>
          
        </form>
      </CardContent>
    </Card>
  )
}

export default LoginPage
