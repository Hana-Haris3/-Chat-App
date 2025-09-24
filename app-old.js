const express=require ('express')
const app=express()

const users=[
    {
        name:'Hana',
        username:'hana',
        password:'789'
    },
    {
        name:'Rinsha',
        username:'Rinsha',
        password:'123'
    },
    {
        name:'Mahira',
        username:'mahira',
        password:'123'
    },
    {
        name:'Afena',
        username:'afena',
        password:'123'
    }
]

const message=[
    {
    //    id:'',
       sender:'',
       rec:'',
       text:''
    }
]
app.use(express.urlencoded())
app.get('/register',(req,res)=>{
    res.sendFile(__dirname+'/html/register.html')
})
app.post('/register',(req,res)=>{
    console.log(req.body)
    // users.push({
    //     username:req.body.username,
    //     name:req.body.name,
    //     password:req.body.paa

    // })
    // const {name,username,password}=req.body
    users.push(req.body)
    return res.redirect('/login')
})
app.get('/login',(req,res)=>{
    res.sendFile(__dirname+'/html/login.html')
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
    return res.sendFile(__dirname+'/html/home.html')
})

app.get('/chat',(req,res)=>{
     if(!req.query?.rec && req.query?.me ){
        return res.redirect('/login')
    }
    return res.sendFile(__dirname+'/html/chats.html')
})

app.post('/chat',(req,res)=>{
    message.push(req.body)
    return res.redirect(`/chat?me=${req.body.sender}&rec=${req.body.rec}`)
})

app.get('/getusers',(req,res)=>{
    return res.json(users)
})
app.get('/getchat',(req,res)=>{
    return res.json({msgs:message})
})
app.listen(3000,()=>{
    console.log('App started..')
})