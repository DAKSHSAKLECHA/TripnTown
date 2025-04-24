 mapboxgl.accessToken= mapToken;

        const map = new mapboxgl.Map({
            container: 'map', // container id
            style: "mapbox://styles/mapbox/streets-v12",
            center: coordinates, // starting position [lng, lat]
            zoom: 5// starting zoom
        });


        const marker = new mapboxgl.Marker({color:"red"})
        .setLngLat(coordinates)//listing.geometry.coordinates that are saved in the database
        .addTo(map);
