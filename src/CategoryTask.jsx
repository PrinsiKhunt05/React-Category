import React, { useState } from 'react'
import { Button, Box, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

function CategoryTask() {
    const data = [
    { category: "Flower", name: "Rose" },
    { category: "Flower", name: "Sunflower" },
    { category: "Flower", name: "Jasmine" },
    { category: "Flower", name: "Lotus" },
    { category: "Flower", name: "Lily" },

    { category: "Animal", name: "Dog" },
    { category: "Animal", name: "Lion" },
    { category: "Animal", name: "Tiger" },
    { category: "Animal", name: "Monkey" },
    { category: "Animal", name: "Donkey" },

    { category: "Cloths", name: "Jeans" },
    { category: "Cloths", name: "Plaza" },
    { category: "Cloths", name: "Code-set" },
    { category: "Cloths", name: "Pajama" },
    { category: "Cloths", name: "IndoWestern" },
  ];

  const [filteredData, setFilteredData] = useState(data);

  const filterCategory = (cat) => {
    if (cat === "ALL") {
      setFilteredData(data);
    } else {
      setFilteredData(data.filter((item) => item.category === cat));
    }
  };
  return (
    <>
        <Box sx={{ p: 3 }}>
      {/* Buttons */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <Button variant="contained" onClick={() => filterCategory("Flower")}>
          Flower
        </Button>

        <Button variant="contained" onClick={() => filterCategory("Animal")}>
          Animal
        </Button>

        <Button variant="contained" onClick={() => filterCategory("Cloths")}>
          Cloths
        </Button>

        <Button variant="contained" color="secondary" onClick={() => filterCategory("ALL")}>
          ALL
        </Button>
      </Box>

      {/* Table */}
      <Table sx={{ width: 350, border: "1px solid red" }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#ffe0e0" }}>
            <TableCell sx={{ border: "1px solid red" }}>Name</TableCell>
            <TableCell sx={{ border: "1px solid red" }}>Category</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filteredData.map((item, index) => (
            <TableRow key={index}>
              <TableCell sx={{ border: "1px solid red" }}>{item.name}</TableCell>
              <TableCell sx={{ border: "1px solid red" }}>{item.category}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
    
    </>
  )
}

export default CategoryTask
