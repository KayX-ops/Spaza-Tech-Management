useEffect(() => {
  fetch("https://localhost:7141/api/User")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}, []);
