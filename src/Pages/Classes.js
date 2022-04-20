import React from "react";

import { Table, Button } from "antd";

const dataSource = [
    {
      key: '1',
      name: 'First Grade',
    },
    {
      key: '2',
      name: 'Second Grade',
    },
    {
        key: '3',
        name: 'Third Grade',
    },
    {
        key: '4',
        name: 'Fourth Grade',
    },
    {
        key: '5',
        name: 'Fifth Grade',
    }
  ];
  
  const columns = [
    {
      title: 'Class Name',
      dataIndex: 'name',
      key: 'className',
      filters: [
          {
              text: 'Hadi',
              value: 'Fourth'
          }
      ],
      onFilter: (value, record) => record.name.indexOf(value) !== -1,
    }
  ];


export default function Classes () {
    return(
        <div>
            <Table dataSource={dataSource} columns={columns} pagination={false} />
            <div style={{height: '100px'}}></div>
            <Button style={{position: 'absolute', right: '60px'}} type="primary">Add New Class</Button>
            <div style={{height: '100px'}}></div>
        </div>
    );
}