const Campground = require('../models/campground')
const mongoose = require('mongoose')
const cities = require('./cities')
const { descriptors, places } = require('./seedHelpers')

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp-maptiler')
    .then(() => {
        console.log("MONGOOSE CONNECTION WORKED PROPERLY!!")
    })
    .catch(err => {
        console.log("OH NOO MONGOOSE CONNECTION ERROR!!", err)
    })

const sample = array => array[Math.floor(Math.random() * array.length)]

const seedDB = async () => {
    await Campground.deleteMany({})
    for (i = 0; i < 50; i++) {
        const random162 = Math.floor(Math.random() * 162)
        const price = Math.floor(Math.random() * 1001) + 1500;   //1001 cause value between 1500 to 2500 and start from 1500 so +1500
        const camp = new Campground({
            author: '697ddd454096805f3b52dc70',
            location: `${cities[random162].city}, ${cities[random162].admin_name}`,
            geometry: {
                type: "Point",
                coordinates: [
                    parseFloat(cities[random162].lng), // longitude FIRST
                    parseFloat(cities[random162].lat), // latitude SECOND
                ]
            },
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus molestiae obcaecati iure rerum excepturi quo corporis minus provident sit et, doloremque, nisi dolorum sed distinctio cum! Quaerat unde vitae sequi!',
            price,
            images: [
                {
                    url: 'https://res.cloudinary.com/drx4ww31z/image/upload/v1769600062/CampZone/xtj4jbenffuv5lddppsr.jpg',
                    filename: 'CampZone/xtj4jbenffuv5lddppsr',
                },
                {
                    url: 'https://res.cloudinary.com/drx4ww31z/image/upload/v1769600063/CampZone/q4c6evk6iaffsx3sgufc.jpg',
                    filename: 'CampZone/q4c6evk6iaffsx3sgufc',
                },
                {
                    url: 'https://res.cloudinary.com/drx4ww31z/image/upload/v1769600062/CampZone/rlbujqhwjutahrblko95.jpg',
                    filename: 'CampZone/rlbujqhwjutahrblko95',
                }

            ]

        })

        await camp.save();

    }
}

// https://picsum.photos/400?random=
seedDB().then(() => {
    mongoose.connection.close()
})
