import express from 'express';
import { propertyModel } from '../model/table.js'
const adminRoute = express.Router();
adminRoute.post('/add-property', async (req, res) => {
    try {
        const { title, price, area, description, location } = req.body;
        const { pic } = req.files;
        pic.mv("uploads/" + pic?.name, (err) => {
            if (err) {
                res.json({
                    code: 400,
                    message: "Error in File Upload.",
                    data: ''
                })
            }
        })
        const isExist = await propertyModel.findOne({ title });
        if (isExist) {
            res.json({
                code: 400,
                message: "Property Already Exist.",
                data: isExist
            })
        } else {

            const data = new propertyModel({ title, price, area, description, location, pic: pic?.name })
            const result = await data.save();
            res.json({
                code: 200,
                message: "Property Added Successfully..",
                data: result
            })
        }
    } catch (err) {
        res.json({
            code: 500,
            message: "Internal Server Error.",
            data: ''
        })
    }


})

adminRoute.get('/property-list', async (req, res) => {
    try {
        const result = await propertyModel.find();
        if (result?.length > 0) {
            res.json({
                code: 200,
                message: "Data fetched successfully..",
                data: result
            })
        } else {
            res.json({
                code: 400,
                message: "Data Not Found.",
                data: []
            })
        }
    } catch (err) {
        res.json({
            code: 500,
            message: "Internal Server Error.",
            data: []
        })
    }
})
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  contact: { type: String, required: true },
  address: { type: String, required: true },
});

const Contact = mongoose.model('Contact', contactSchema);


app.post('/api/add-contact', async (req, res) => {
  try {
    const { name, email, contact, address } = req.body;
    const newContact = new Contact({ name, email, contact, address });
    await newContact.save();
    res.status(200).json({
      code: 200,
      message: 'Contact added successfully',
    });
  } catch (err) {
    res.status(500).json({
      code: 500,
      message: 'Error in saving contact data',
    });
  }
});

export default adminRoute;