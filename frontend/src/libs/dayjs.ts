/* eslint-disable import/no-named-as-default-member */
import day from 'dayjs'
import duration from 'dayjs/plugin/duration'
import relativeTime from 'dayjs/plugin/relativeTime'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import 'dayjs/locale/ja'

day.extend(utc)
day.extend(timezone)
day.extend(relativeTime)
day.extend(duration)
day.locale('ja')
day.tz.setDefault('Asia/Tokyo')

export const dayjs = day
