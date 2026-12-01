import express, { json, request, response } from "express"
import morgan from 'morgan'


const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.use(express.static('dist'))

morgan.token("body", function (req, res) {
  return JSON.stringify(req.body)
})

app.use(morgan(":method :url :status :res[content-length] - :response-time ms :body"))


let phonebook = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get("/api/persons", (request, response) => {
  response.json(phonebook)
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

app.get("/info", (request, response) => {
    const count = phonebook.length
    response.send(`Phonebook has info for ${count} people
        ${new Date()}`)
})

app.get("/api/persons/:id", (request, response) => {
    const a = request.params.id
    const person = phonebook.find(person => person.id === a)
    
    if(person){
        response.json(person)
    } else {
        response.status(404).end()
    }
})

app.delete("/api/persons/:id", (request, response) => {
    const b = Number(request.params.id)
    phonebook = phonebook.filter(item => item.id !== b)
    response.status(204).end()
})


app.post("/api/persons", (request, response) => {
  const name = request.body.name
  const numb = request.body.number

  if (!name){
    response.status(400).json('name is missing')
  } else if (!numb){
    response.status(400).json('number is missing')
  } else if (phonebook.some(person => person.name === name)){
    response.status(400).json('name must be unique')
  } else {
    const newid = {"id":Math.random(), "name":name, "number":numb}
    phonebook.push(newid)
    response.status(201).json(newid)
  }
})

app.put("/api/persons/:id", (request, response) => {
  const id = Number(request.params.id)
  const name = request.body.name
  const numb = request.body.number
  const person = phonebook.find(person => person.id === id)
  
  if (person === undefined) {
    return response.status(404).end()
}
  if (!name){
    response.status(400).json('name is missing')
  } else if (!numb){
    response.status(400).json('number is missing')
  } else if (phonebook.some(person => person.name === name && person.id !== id)){
    response.status(400).json('name must be unique')
  } else {
    person.name = name
    person.number = numb
    response.json(person)
  }
})