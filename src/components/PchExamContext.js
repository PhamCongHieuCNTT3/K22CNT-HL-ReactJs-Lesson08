import React, { useContext, useEffect, useState } from 'react'
import PchExamInfo from './PchExamInfo'

import { ThemeContext } from './PchExampleContext';

export default function PchExamContext() {
    let theme = useContext(ThemeContext);
   
  return (
    <div>
        <p className={theme}>
            Áp dụng:
            <br/>
            <span className={theme}>
                useContext là một React Hook cho phép truy cập dữ liệu từ Context mà không cần phải truyền props qua nhiều cấp (tránh tình trạng props drilling).
            </span>
        </p>
        <PchExamInfo />
    </div>
  )
}