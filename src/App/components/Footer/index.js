import React from 'react'
import './Footer.css'
import moment from 'moment'
export default (props) =>(
    <footer className="footer">
        <div className="footer-inner">
        <span className="text-muted">{` ${props.appName} - v${props.appVersion} `}</span>
        <br></br>
        <span className="text-muted">{`Copyright (c) ${moment().format('YYYY')}`} </span>
        </div>
    </footer>
)