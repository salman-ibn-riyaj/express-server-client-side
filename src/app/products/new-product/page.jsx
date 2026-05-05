"use client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";

const AddNewProductPage = () => {
  const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const newProduct = Object.fromEntries(formData.entries());
    console.log(newProduct);

    const req = await fetch('http://localhost:5001/products',{
        method:'POST',
        headers:{'content-type':'application/json'},
        body:JSON.stringify(newProduct)
    })

    const res = await req.json();
    // console.log(createdData);

    if(res.success){
        alert('Product successfully added')
        redirect('/products')
    }
  };
  return (
    <Form className="flex w-96 p-4 flex-col gap-4" onSubmit={onSubmit}>
      <TextField
        isRequired
        name="name"
        type="text"
        
      >
        <Label>Name</Label>
        <Input placeholder="Enter your name" />
        <FieldError />
      </TextField>
      <TextField
        isRequired
        
        name="price"
        type="text"
        
      >
        <Label>Price</Label>
        <Input placeholder="Enter your password" />
        
        <FieldError />
      </TextField>
      <div className="flex gap-2">
        <Button type="submit">
          <Check />
          Add Products
        </Button>
        <Button className={'bg-amber-100 text-red-500'} type="reset" variant="tertiary">
          Reset
        </Button>
      </div>
    </Form>
  );
};

export default AddNewProductPage;
