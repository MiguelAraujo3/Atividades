function takeAndShow() {
  const name = document.getElementById('nameid').value;
  console.log('atualizando...')
  if (document.querySelector('#formulario').style.display == 'none'){
    document.querySelector('#formulario').style.display = 'block'
    document.querySelector('#result').style.display = 'none'
  }
  else {
    document.querySelector('#formulario').style.display = 'none'
    document.querySelector('#result').style.display = 'block'
    document.querySelector('.result').textContent = `Olá ${name}, Tudo bem?`
  }

}

document.getElementById('btnResult').addEventListener('click', takeAndShow)
document.getElementById('btnBack').addEventListener('click', takeAndShow)