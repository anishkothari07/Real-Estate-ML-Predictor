var predictionHistory = [];

function getBathValue() {
  var uiBathrooms = document.getElementsByName("uiBathrooms");
  for(var i = 0; i < uiBathrooms.length; i++) {
    if(uiBathrooms[i].checked) {
        return parseInt(uiBathrooms[i].value);
    }
  }
  return -1; // Invalid Value
}

function getBHKValue() {
  var uiBHK = document.getElementsByName("uiBHK");
  for(var i = 0; i < uiBHK.length; i++) {
    if(uiBHK[i].checked) {
        return parseInt(uiBHK[i].value);
    }
  }
  return -1; // Invalid Value
}

function formatCurrency(value) {
  return "₹ " + value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function calculateLoanEmi(priceLakh, interestRate, years) {
  var principal = priceLakh * 100000 * 0.8; // 80% loan amount
  var monthlyRate = interestRate / 12;
  var months = years * 12;
  var factor = Math.pow(1 + monthlyRate, months);
  var emi = principal * monthlyRate * factor / (factor - 1);
  return Math.round(emi);
}

function calculateAffordability(priceLakh, monthlyEmi) {
  var valueRatio = monthlyEmi / (priceLakh * 100000);
  if (valueRatio <= 0.009) {
    return "Very affordable";
  } else if (valueRatio <= 0.013) {
    return "Moderately affordable";
  } else if (valueRatio <= 0.017) {
    return "Stretch budget";
  }
  return "High monthly burden";
}

function updateHistory() {
  var historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  if(predictionHistory.length === 0) {
    historyList.innerHTML = "<li>No estimates yet. Try a prediction first.</li>";
    return;
  }

  predictionHistory.slice().reverse().forEach(function(item) {
    var listItem = document.createElement("li");
    listItem.innerHTML = "<strong>" + item.price + " L</strong> — " + item.sqft + " sqft • " + item.bhk + " BHK • " + item.bath + " Bath • " + item.location;
    historyList.appendChild(listItem);
  });
}

function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");
  var sqftEl = document.getElementById("uiSqft");
  var bhk = getBHKValue();
  var bathrooms = getBathValue();
  var location = document.getElementById("uiLocations");
  var estPrice = document.getElementById("uiEstimatedPrice");
  var metaPrice = document.getElementById("uiPricePerSqft");
  var metaEmi = document.getElementById("uiMonthlyEmi");

  var sqft = parseFloat(sqftEl.value);
  if(isNaN(sqft) || sqft <= 0) {
    estPrice.innerHTML = "<h2>Please enter a valid square footage.</h2>";
    metaPrice.textContent = "--";
    metaEmi.textContent = "--";
    var affEl = document.getElementById("uiAffordability");
    if (affEl) affEl.textContent = "--";
    return;
  }

  var url = "http://127.0.0.1:5000/predict_home_price";

  $.post(url, {
      total_sqft: sqft,
      bhk: bhk,
      bath: bathrooms,
      location: location.value
  },function(data, status) {
      console.log(data.estimated_price);
      var price = parseFloat(data.estimated_price).toFixed(2);
      var pricePerSqft = Math.round((price * 100000) / sqft);
      var monthlyEmi = calculateLoanEmi(price, 0.085, 20);
      var affordability = calculateAffordability(price, monthlyEmi);
      var affEl = document.getElementById("uiAffordability");

      estPrice.innerHTML = "<div class='result-main'><h2>" + price + " Lakh</h2></div>";
      metaPrice.textContent = formatCurrency(pricePerSqft) + " / sqft";
      metaEmi.textContent = formatCurrency(monthlyEmi) + "/mo";
      if (affEl) affEl.textContent = affordability;

      predictionHistory.push({
        price: price,
        sqft: sqft,
        bhk: bhk,
        bath: bathrooms,
        location: location.value
      });
      if(predictionHistory.length > 5) {
        predictionHistory.shift();
      }
      updateHistory();
      var predictionCount = document.getElementById("predictionCount");
      if(predictionCount) {
          predictionCount.textContent = predictionHistory.length;
      }
      console.log(status);
  });
}

function onPageLoad() {
  console.log( "document loaded" );
  var url = "http://127.0.0.1:5000/get_location_names";
  $.get(url,function(data, status) {
      console.log("got response for get_location_names request");
      if(data) {
          var locations = data.locations;
          var uiLocations = document.getElementById("uiLocations");
          $('#uiLocations').empty();
          for(var i in locations) {
              var opt = new Option(locations[i]);
              $('#uiLocations').append(opt);
          }
      }
  });
  updateHistory();
}

window.onload = onPageLoad;