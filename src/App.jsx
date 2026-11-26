function MenuItem({ name, price }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
      </p>
    </>
  )
}


function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  )
}

const friedChicken = (
  <>
    <MenuItem name={"2pc Fried Chicken Set"} price={"RM 10.00"} />
    <MenuItem name={"6 piece nugget"} price={"RM 6.00"} />
  </>
)



export default function App() {
  return (
    <>
      <h1>Uncle Haris Fried Chicken</h1>
      <Category title={"Fried Chicken"} foods={friedChicken} />
    </>
  )
}