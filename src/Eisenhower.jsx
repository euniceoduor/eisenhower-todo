import React from 'react';
import { useState, useRef } from 'react';

function Eisenhower() {
    
    return (
        <>
            <div className="eisenhower-info">

                <h3>The Eisenhower Matrix</h3>
                <p>
                    The Eisenhower Matrix helps you prioritise tasks by urgency and importance,
                    dividing them into four categories:
                </p>

                <ul>
                    <li><strong>Do Now</strong> — urgent & important tasks that need immediate action.</li>
                    <li><strong>Schedule</strong> — important but not urgent tasks that support long‑term goals.</li>
                    <li><strong>Delegate</strong> — urgent but not important tasks someone else can handle.</li>
                    <li><strong>Delete</strong> — tasks that add little value and can be removed.</li>
                </ul>

            </div>

        </>
    )
};

export default Eisenhower;