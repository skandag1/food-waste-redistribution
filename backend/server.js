const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Food = require('./models/Food');
const Request = require('./models/Request');

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.post('/addFood', async (req, res) => {
  try {
    const { foodName, quantity, expiry, donorName } = req.body;

    if (!foodName || !quantity || !expiry || !donorName) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const newFood = new Food({ foodName, quantity, expiry, donorName });
    await newFood.save();

    res.status(201).json({ message: 'Food added successfully!', food: newFood });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.get('/getFood', async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.status(200).json(foods);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.post('/requestFood', async (req, res) => {
  try {
    const { foodId, foodName, receiverName, requestedQuantity } = req.body;

    if (!foodId || !receiverName || !requestedQuantity) {
      return res.status(400).json({ message: 'foodId, receiverName, and requestedQuantity are required.' });
    }

    const reqQty = Number(requestedQuantity);
    if (reqQty <= 0) {
      return res.status(400).json({ message: 'Requested quantity must be at least 1.' });
    }

    const food = await Food.findById(foodId);
    if (!food || food.quantity <= 0) {
      return res.status(400).json({ message: 'This food item is no longer available.' });
    }

    if (reqQty > food.quantity) {
      return res.status(400).json({ message: `You cannot request more than the available quantity (${food.quantity}).` });
    }

    const newRequest = new Request({ foodId, foodName, receiverName, requestedQuantity: reqQty });
    await newRequest.save();

    res.status(201).json({ message: 'Food requested successfully!', request: newRequest });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.get('/getRequests', async (req, res) => {
  try {
    const requests = await Request.find().sort({ timestamp: 1 });
    res.status(200).json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.delete('/serveFirst', async (req, res) => {
  try {
    const firstRequest = await Request.findOne().sort({ timestamp: 1 });
    if (!firstRequest) {
      return res.status(404).json({ message: 'Queue is empty. No requests to serve.' });
    }

    const food = await Food.findById(firstRequest.foodId);

    if (food) {
      const remainingQty = food.quantity - firstRequest.requestedQuantity;
      if (remainingQty <= 0) {
        await Food.findByIdAndDelete(firstRequest.foodId);
      } else {
        await Food.findByIdAndUpdate(firstRequest.foodId, {
          quantity: remainingQty,
          status: 'available',
        });
      }
    }

    await Request.findByIdAndDelete(firstRequest._id);

    res.status(200).json({ message: 'First request served!', served: firstRequest });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
