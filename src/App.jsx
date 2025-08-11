import { useEffect, memo } from 'react'
// import { useForm, useWatch } from "react-hook-form" // v7.62.0, behavior changed
import { useForm, useWatch } from "react-hook-form755" // v7.55.0, behavior changed
// import { useForm, useWatch } from "react-hook-form754" // v7.54.2

const defaultName = { label: 'default label' }
const defaultValues = { name: defaultName }

function App() {
  const { register, handleSubmit, control } = useForm({
    defaultValues,
  });

  return (
    <div>
      <div>
        <h1>react-hook-form <b>v7.55.0</b></h1>
        <form onSubmit={handleSubmit(
          data => console.log("==== onSubmit called ====", data),
          console.error
        )}>
          <input {...register("name")} />
          <button type="submit">Submit</button>
        </form>
      </div>
      <OtherField control={control} />
    </div>
  )
}

const OtherField = memo(({ control }) => {
  const watchName = useWatch({ control, name: "name" });

  console.log("==== useWatch triggered ====: ", watchName === defaultName);

  useEffect(() => {
    console.log("==== useEffect triggered ====");
    // resetField('OtherFieldName')
  }, [watchName]);

  return null
})


export default App
