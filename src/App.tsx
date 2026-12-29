/*
* This file is part of HyCalc.
*
* HyCalc is free software: you can redistribute it and/or modify
* it under the terms of the GNU General Public License as published by
* the Free Software Foundation, either version 3 of the License, or
* (at your option) any later version.
*
* HyCalc is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
* GNU General Public License for more details.
*
* You should have received a copy of the GNU General Public License
* along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import { createHashRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { CalendarView } from './views/CalendarPage'
import { SummaryView } from './views/Summary'

// import themes and global styles and vars
import 'global/assets/reset.css'
import 'global/assets/app.css'
import 'global/assets/common.css'
import 'global/assets/themes/theme-dark.css'

const router = createHashRouter([
  {
    index: true,
    Component: CalendarView
  },
  {
    path: '/summary/:year',
    Component: SummaryView
  },
  {
    path: '/:year/:month',
    Component: CalendarView
  }
])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
