import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useForm } from '@/hooks/useAsync'
import { useState } from 'react'

export default function HomePage() {
  const [message, setMessage] = useState('')
  const { values, handleChange, handleSubmit } = useForm(
    { name: '', email: '' },
    async (values) => {
      console.log('Form submitted:', values)
      setMessage('Form submitted successfully!')
    }
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        <Card className="bg-slate-800 border-slate-700 p-8">
          <h1 className="text-white text-4xl font-bold mb-2">Welcome Home</h1>
          <p className="text-slate-400 mb-8">
            This is a production-ready React + Vite + Tailwind + shadcn/ui starter
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Name
              </label>
              <Input
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>

            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Email
              </label>
              <Input
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>

            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 w-full">
              Submit
            </Button>
          </form>

          {message && (
            <div className="mt-6 p-4 bg-green-900/20 border border-green-700 rounded-md">
              <p className="text-green-300">{message}</p>
            </div>
          )}
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {['Fast', 'Modern', 'Scalable'].map((item) => (
            <Card key={item} className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-white font-bold text-lg">{item}</h3>
              <p className="text-slate-400 mt-2">
                Built with latest technologies and best practices
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
