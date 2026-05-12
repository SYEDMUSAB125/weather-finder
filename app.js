const apiKey = "8d86be893d2f42a188d131751260905";

  const getWeather = async ()=> {
    const city = document.getElementById("cityInput").value
    
    const weatherUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`

    try{
      const response = await fetch(weatherUrl);
    
      const data = await response.json();
        console.log(data);
        
        if(city === ""){
            Swal.fire({
                icon: "warning",
                title: "Input Required",
                text: "Please enter a city name"
              });
              return;
        }


        if(response.status === 200){
         Swal.fire({
  title: "Weather Api Called!",
  text: "Api brings data successfully!",
  icon: "success"
});
        }

      if(response.status === 401){
        alert("Invalid API Key. Please check your OpenWeather API key");
      }
      

      // Invalid API Key
    //   if(response.status === 401){
    //     Swal.fire({
    //       icon: "error",
    //       title: "Invalid API Key",
    //       text: "Please check your OpenWeather API key"
    //     });
    //     return;
    //   }

      // City not found
    

      // Weather Data
      document.getElementById("temp").innerText =
      data.current.temp_c + "°C";

      document.getElementById("city").innerText =
        data.location.name;

      document.getElementById("condition").innerText =
        data.current.condition.text;

      document.getElementById("humidity").innerText =
        data.current.humidity + "%";

      document.getElementById("wind").innerText =
        data.current.wind_kph + " km/h";

      // Success Alert
    //   Swal.fire({
    //     icon: "success",
    //     title: "Weather Loaded",
    //     text: `Showing weather for ${data.name}`,
    //     timer: 1500,
    //     showConfirmButton: false
    //   });

      // Flip Card
      document.getElementById("container").classList.add("flip");

    }catch(error){

        
        Swal.fire({
          icon: "error",
          title: "City Not Found",
          text: "Please enter valid city name"
        });
        return;
      }

    
  }

  function goBack(){
    document.getElementById("container").classList.remove("flip");
  }