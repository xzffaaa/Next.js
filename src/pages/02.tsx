// CSR

import { useState, useEffect } from 'react';

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: string;
};

export default function Page({ data }: { data: Todo }) {
  return (
    <div>
      <h2>hello page 01</h2>
      {JSON.stringify(data)}
    </div>
  );
}

export async function getServerSideProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  console.log(res);
  const data: Todo = await res.json();
  return {
    props: {
      data,
    },
  };
}
