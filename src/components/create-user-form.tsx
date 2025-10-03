'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Formik, Form } from 'formik'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createUserValidationSchema, type CreateUserFormValues } from '@/lib/validations'

interface CreateUserFormProps {
  isPublicRegistration?: boolean
}

export function CreateUserForm({ isPublicRegistration = false }: CreateUserFormProps) {
  const router = useRouter()

  const initialValues: CreateUserFormValues = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  }

  const handleSubmit = async (values: CreateUserFormValues, { setSubmitting, setStatus, resetForm }: any) => {
    setStatus(null)

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email: values.email, 
          password: values.password, 
          name: values.name, 
          role: values.role 
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({ 
          success: `Usuario ${data.user.name} creado exitosamente`,
          type: 'success'
        })
        
        if (isPublicRegistration) {
          // Si es registro público, redirigir al login después de 2 segundos
          setTimeout(() => {
            router.push('/login')
          }, 2000)
        } else {
          // Si es admin creando usuario, limpiar formulario
          resetForm()
        }
      } else {
        setStatus({ 
          error: data.error || 'Error al crear usuario',
          type: 'error'
        })
      }
    } catch (error) {
      setStatus({ 
        error: 'Error de conexión',
        type: 'error'
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Crear Nuevo Usuario</CardTitle>
        <CardDescription>
          Agrega un nuevo usuario al sistema
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Formik
          initialValues={initialValues}
          validationSchema={createUserValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, isSubmitting, status, handleChange, handleBlur, setFieldValue }) => (
            <Form className="space-y-4">
              {status?.success && (
                <div className="p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
                  {status.success}
                </div>
              )}
              
              {status?.error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                  {status.error}
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Juan Pérez"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {touched.name && errors.name && (
                  <p className="text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="usuario@ejemplo.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {touched.email && errors.email && (
                  <p className="text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {touched.password && errors.password && (
                  <p className="text-sm text-red-600">{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {touched.confirmPassword && errors.confirmPassword && (
                  <p className="text-sm text-red-600">{errors.confirmPassword}</p>
                )}
              </div>

              {!isPublicRegistration && (
                <div className="space-y-2">
                  <Label htmlFor="role">Rol</Label>
                  <Select 
                    value={values.role} 
                    onValueChange={(value) => setFieldValue('role', value)} 
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar rol" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">Usuario</SelectItem>
                      <SelectItem value="admin">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                  {touched.role && errors.role && (
                    <p className="text-sm text-red-600">{errors.role}</p>
                  )}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Creando usuario...' : (isPublicRegistration ? 'Registrarse' : 'Crear Usuario')}
              </Button>
            </Form>
          )}
        </Formik>
      </CardContent>
    </Card>
  )
}