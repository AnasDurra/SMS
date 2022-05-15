import React, { useEffect, useState } from "react";
import { Badge, Button, Calendar, Col, Radio, Row, Select, Typography } from "antd";
import NewEventModal from './NewEventModal';
import { connect } from "react-redux";
import * as eventsActions from '../../redux/events/actions';
import { useNavigate } from "react-router-dom";
import DeleteEventModal from "./DeleteEventModal";

function Cale(props) {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState({});
    const [isDeleteVisible, setIsDeleteVisible] = useState(false);

    useEffect(() => {
        props.getEvents();
    }, [])

    const events = props.events;

    const dateCell = (value) => {
        let day = null;
        if(events.length) {
            day = events.find(d => d.date === value.format('YYYY-MM-DD').toString());
        }
        if (day) {
            return (
                <ul className="events">
                    {day.events.map(e => (
                        <Row key={e.id} >
                            <Col pull={8} offset={0}>
                                <Badge text={e.content} status="success" />
                            </Col>
                        </Row>
                    ))}
                </ul>
            );
        }
    }

    const onSelect = (v) => {
        let foundEvent = events.find(e => e.date == v.format('YYYY-MM-DD'));
        if(foundEvent) {
            setSelectedEvent(foundEvent);
            setIsDeleteVisible(true);
        }
    }

    const onCreate = (values) => {
        values.date = values.date.format('YYYY-MM-DD');
        props.addEvent(values);
        setIsModalVisible(false);
    }

    const onDelete = (values) => {
        console.log(values);
        props.deleteEvent(values);
        setIsDeleteVisible(false);
    }

    return (
        <div>
            <Calendar
                dateCellRender={dateCell}
                onSelect={onSelect}
                headerRender={({ value, type, onChange, onTypeChange }) => {
                    const start = 0;
                    const end = 12;
                    const monthOptions = [];

                    const current = value.clone();
                    const localeData = value.localeData();
                    const months = [];
                    for (let i = 0; i < 12; i++) {
                        current.month(i);
                        months.push(localeData.monthsShort(current));
                    }

                    for (let index = start; index < end; index++) {
                        monthOptions.push(
                            <Select.Option className="month-item" key={`${index}`}>
                                {months[index]}
                            </Select.Option>,
                        );
                    }
                    const month = value.month();

                    const year = value.year();
                    const options = [];
                    for (let i = year - 10; i < year + 10; i += 1) {
                        options.push(
                            <Select.Option key={i} value={i} className="year-item">
                                {i}
                            </Select.Option>,
                        );
                    }
                    return (
                        <div style={{ padding: 8 }}>
                            <Typography.Title style={{marginLeft: '10px'}} level={4}>Events</Typography.Title>
                            <Row gutter={8}>
                                <Col>
                                    <Radio.Group size="small" onChange={e => onTypeChange(e.target.value)} value={type}>
                                        <Radio.Button value="month">Month</Radio.Button>
                                        <Radio.Button value="year">Year</Radio.Button>
                                    </Radio.Group>
                                </Col>
                                <Col>
                                    <Select
                                        size="small"
                                        dropdownMatchSelectWidth={false}
                                        className="my-year-select"
                                        onChange={newYear => {
                                            const now = value.clone().year(newYear);
                                            onChange(now);
                                        }}
                                        value={String(year)}
                                    >
                                        {options}
                                    </Select>
                                </Col>
                                <Col>
                                    <Select
                                        size="small"
                                        dropdownMatchSelectWidth={false}
                                        value={String(month)}
                                        onChange={selectedMonth => {
                                            const newValue = value.clone();
                                            newValue.month(parseInt(selectedMonth, 10));
                                            onChange(newValue);
                                        }}
                                    >
                                        {monthOptions}
                                    </Select>
                                </Col>
                                <Col offset={17} >
                                    <Button
                                        size="small"
                                        type="primary"
                                        onClick={() => setIsModalVisible(true)}
                                    >
                                        Add Event
                                    </Button>
                                </Col>
                            </Row>
                        </div>
                    );
                }}
            />
            <NewEventModal
                visible={isModalVisible}
                onCreate={onCreate}
                onCancel={() => setIsModalVisible(false)}
            />
            <DeleteEventModal
                visible={isDeleteVisible}
                onCancel={() => setIsDeleteVisible(false)}
                events={selectedEvent}
                onDelete={onDelete} 
            />
        </div>
    );
}

const mapStateToProps = state => {
    return {
        events: state.eventsReducer.events,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getEvents: () => {
            dispatch(
                eventsActions.getEvents()
            )
        },
        addEvent: (payload) => {
            dispatch(
                eventsActions.addEvent(payload)
            )
        },
        deleteEvent: (payload) => {
            dispatch(
                eventsActions.deleteEvent(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Cale);