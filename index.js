let express = require('express');
let mongoose = require('mongoose');
let Enquery = require('./models/enqueries');

require('dotenv').config();
let app = express();

app.use(express.json());


app.post('/enquery',(req,res)=>{

    let  newEnquery = new Enquery({
        name: req.body.name,
        email:req.body.email,
        phone:req.body.phone
    });

    newEnquery.save().then((enquery)=>{
        res.send({status:true, msg:"enquery saved", data:enquery})
    }).catch((err)=>{
        res.send({status:false, msg:"enquery not saved", data:err})
    })
});




mongoose.connect(process.env.dburl).then(()=>{
    console.log("connected to database");
    app.listen(process.env.port,()=>{
        console.log(`server is running at port ${process.env.port}`);
    });
})






// let express = require('express');
// let mongoose = require('mongoose');
// let Enquery = require('./models/enqueries');

// require('dotenv').config();
// let app = express();

// app.use(express.json());

// /* ---------------- Create (Insert) ---------------- */
// app.post('/enquery', (req, res) => {
//     let newEnquery = new Enquery({
//         name: req.body.name,
//         email: req.body.email,
//         phone: req.body.phone
//     });

//     newEnquery.save()
//         .then((enquery) => res.send({ status: true, msg: "Enquery saved", data: enquery }))
//         .catch((err) => res.send({ status: false, msg: "Enquery not saved", data: err }));
// });

// /* ---------------- Read (All) ---------------- */
// app.get('/enquery', (req, res) => {
//     Enquery.find()
//         .then((enqueries) => res.send({ status: true, msg: "All enqueries", data: enqueries }))
//         .catch((err) => res.send({ status: false, msg: "Error fetching enqueries", data: err }));
// });

// /* ---------------- Read (Single by ID) ---------------- */
// app.get('/enquery/:id', (req, res) => {
//     Enquery.findById(req.params.id)
//         .then((enquery) => {
//             if (!enquery) return res.send({ status: false, msg: "Enquery not found" });
//             res.send({ status: true, msg: "Single enquery", data: enquery });
//         })
//         .catch((err) => res.send({ status: false, msg: "Error fetching enquery", data: err }));
// });

// /* ---------------- Update ---------------- */
// app.put('/enquery/:id', (req, res) => {
//     Enquery.findByIdAndUpdate(
//         req.params.id,
//         {
//             name: req.body.name,
//             email: req.body.email,
//             phone: req.body.phone
//         },
//         { new: true } // return updated doc
//     )
//         .then((updated) => {
//             if (!updated) return res.send({ status: false, msg: "Enquery not found" });
//             res.send({ status: true, msg: "Enquery updated", data: updated });
//         })
//         .catch((err) => res.send({ status: false, msg: "Error updating enquery", data: err }));
// });

// /* ---------------- Delete ---------------- */
// app.delete('/enquery/:id', (req, res) => {
//     Enquery.findByIdAndDelete(req.params.id)
//         .then((deleted) => {
//             if (!deleted) return res.send({ status: false, msg: "Enquery not found" });
//             res.send({ status: true, msg: "Enquery deleted", data: deleted });
//         })
//         .catch((err) => res.send({ status: false, msg: "Error deleting enquery", data: err }));
// });

// /* ---------------- Find by Email ---------------- */
// app.get('/enquery/find/email/:email', (req, res) => {
//     Enquery.findOne({ email: req.params.email })
//         .then((enquery) => {
//             if (!enquery) return res.send({ status: false, msg: "No enquery with this email" });
//             res.send({ status: true, msg: "Found enquery", data: enquery });
//         })
//         .catch((err) => res.send({ status: false, msg: "Error finding enquery", data: err }));
// });


// /* ---------------- Connect DB ---------------- */
// mongoose.connect(process.env.dburl)
//     .then(() => {
//         console.log("Connected to database");
//         app.listen(process.env.port, () => {
//             console.log(`Server is running at port ${process.env.port}`);
//         });
//     })
//     .catch((err) => console.log("DB connection error:", err));
