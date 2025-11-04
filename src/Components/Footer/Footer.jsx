import React from 'react'
import './Footer.scss'


export default function Footer() {
    console.log('footer rendered');
return (
<footer className="footer">
<p>© {new Date().getFullYear()} Ekart. All rights reserved.</p>
</footer>
)
}