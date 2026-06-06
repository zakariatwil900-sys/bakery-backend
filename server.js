const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');

const app = express();

// حزم الأمان الأساسية لحماية السيرفر من الاختراق
app.use(helmet()); 
app.use(cors());   
app.use(express.json()); 

// نقطة تجريبية للتأكد من أن السيرفر يعمل بنجاح
app.get('/api/v1/products', (req, res) => {
    res.status(200).json({
        status: 'success',
        data: {
            products: [
                { _id: "1", name: "كرواسون بالزبدة الفاخرة", price: 12 },
                { _id: "2", name: "كعكة الشوكولاتة الملكية", price: 150 },
                { _id: "3", name: "تارت الفواكه الطازجة", price: 25 }
            ]
        }
    });
});

// الاتصال بقاعدة البيانات السحابية (التي أنشأتها في MongoDB Atlas)
// سيقوم السيرفر بقراءة الرابط بأمان من الإعدادات السحابية لاحقاً
const DB = process.env.MONGO_URI;
mongoose.connect(DB)
    .then(() => console.log('✅ تم الاتصال بقاعدة البيانات السحابية بنجاح!'))
    .catch(err => console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 السيرفر يعمل بنجاح على المنفذ ${PORT}`));
