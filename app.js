const express=require('express')
const app =express()

const users=[
    {
        name:'Hiro Hamada',
        username:'hiro',
        password:'123'
    },
    {
        name:'Tadashi Hamada',
        username:'tadashi',
        password:'123'
    },
    {
        name:'Cass',
        username:'cass',
        password:'123'
    },
    {
        name:'Gogo',
        username:'gogo',
        password:'123'
    }
]

const message=[
    {
       sender:'',
       rec:'',
       text:''
    }
]

app.set('view engine','ejs')
app.set('views','views')
app.use(express.urlencoded())

app.get('/register',(req,res)=>{
    res.render('register')
})
app.post('/register',(req,res)=>{
    users.push(req.body)
    return res.redirect('/login')
})
app.get('/login',(req,res)=>{
    res.render('login')
})
app.post('/login',(req,res)=>{
   const{username,password}=req.body
   const user=users.find((i)=>((i.username==username)&&(i.password==password)))

   if(!user){
    return res.redirect('/login')
   }

   return res.redirect(`/?user=${username}`)

})
app.get('/',(req,res)=>{
    if(!req.query?.user){
        return res.redirect('/login')
    }
    return res.render('home',{user:req.query?.user,users:users})
})
app.get('/chat',(req,res)=>{
     if(!req.query?.rec && req.query?.me ){
        return res.redirect('/login')
    }
    const {me,rec}=req.query
    return res.render('chat',{msgs:message,me,rec})
})

app.post('/chat',(req,res)=>{
    message.push(req.body)
    return res.redirect(`/chat?me=${req.body.sender}&rec=${req.body.rec}`)
})
app.listen(3000,()=>{
    console.log('App started..')
})