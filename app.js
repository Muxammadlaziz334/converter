document.getElementById('currencyInput').addEventListener('input', function(e) {
    let som=e.target.value;
  
    let rubl=150;
    let dollar=11640;
    let euro=13800;
    let yuan=1700;
  
    document.getElementById('rublOutput').textContent=(som/rubl);
    document.getElementById('dollorOutput').textContent=(som/dollar);
    document.getElementById('euroOutput').textContent=(som/euro);
    document.getElementById('yuanOutput').textContent=(som/yuan);
  });