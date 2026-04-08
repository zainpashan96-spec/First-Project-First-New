import './Nav.css'


const Nav = () => {
  return (
    <div className='navbar'> 

<div className='container'>
  <div className='img_container'>🔍</div>
  <p>Research</p>
</div>

<div className='container'>
  <div className='img_container'>✍️</div>
  <p>Script</p>
</div>

<div className='container'>
  <div className='img_container'>🎨</div>
  <p>Media</p>
</div>

<div className='container'>
  <div className='img_container'>🎬</div>
  <p>Edit</p>
</div>

<div className='container'>
  <div className='img_container'>📤</div>
  <p>Publish</p>
</div>

    <div className='right_container'>
      <p>Total Progress : 40%</p>
    </div>

  </div>
  )
}

export default Nav
