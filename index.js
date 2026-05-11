const express = require('express');
const app = express();
const cors = require('cors')
const port = 5000;

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

app.use(cors())
app.use(express.json())

const uri = "mongodb+srv://spi-edupay:dLqqMlBXRvClk2Mc@cluster0.waudx4i.mongodb.net/?appName=Cluster0";

app.get('/', (req, res) => {
    res.send("Home")
})

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();
        await client.db("admin").command({ ping: 1 });

        const database = client.db('spiEduPay')
        const studentsCollection = database.collection('students')


        app.get('/students', async (req, res) => {
            const result = await studentsCollection.find().toArray()

            res.send(result)
        })

        app.get('/students/:id', async (req, res) => {
            const { id } = req.params;

            const result = await studentsCollection.findOne(
                { _id: new ObjectId(id) }
            )
            res.send(result)
        })

        app.post("/students", async (req, res) => {
            const newUser = req.body;

            const existNewUser = await studentsCollection.findOne({
                name: newUser.name,
                fatherName: newUser.fatherName
            })
            if (!existNewUser) {
                const result = await studentsCollection.insertOne(newUser)

                res.send(result)
            }


        })

        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log("Port is running successfuly in", port)
})