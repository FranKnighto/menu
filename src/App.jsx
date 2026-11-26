function MenuItem({ name, price }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
      </p>
    </>
  )
}













export default function App() {
  return (
    <>
      <h1>Uncle Haris Fried Chicken</h1>
      <MenuItem name={"2 pc Fried Chicken Set"} price={"RM10.00"} />
    </>
  )
}