# Day 23 test record

Record actual observations after testing your own page. If you find a problem, record the repair and repeat the affected check. Leave “Not yet tested” until you really run the check.

| Check                     | Expected behavior                                            | Actual observation                                                                                             | Repair and retest, if needed |
| ------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Initial load/reload       | The first message is visible.                                | The welcome message appeared when I opened and reload the webpage                                              | NA                           |
| First activation          | The alternate useful message appears.                        | The thank you message appeared after the first button click                                                   | NA                           |
| Second activation         | The exact first message returns.                             | The original message returned after the second click                                                           | NA                           |
| Keyboard Tab              | The button receives visibly indicated focus.                 | Chrome moved the focus to the button. There is visible outline around showing that the button ha been selected | NA                           |
| Keyboard Enter            | The focused button switches the message.                     | The message changed from the welcome message to the tahnk-you message                                          | NA                           |
| Keyboard Space            | The focused button switches the message.                     | The message returned to the original welcome message                                                           | NA                           |
| Narrow width around 320px | Text and button remain usable without horizontal scrolling.  | No horizontal scrolling                                                                                        | NA                           |
| Browser Console           | Reload and both states produce no uncaught JavaScript error. | No JavaScript errors were caught                                                                               | NA                           |

- Date and browser used: 12/01/2026
- Exact initial and alternate messages I verified:

	Initial message: "Welcome! We are pleased to have you join our agriculture 			innovation workshop."

	Alternate message: " Thank you for your interest! Please prepare your questions 	 	about biological agriculture."

- One conclusion from these tests: We don't need to change HTML or JavaScript to perform these tests. The tests confimed that my webpage displayed 2 alternate messages through a native HTML button. Interactions works with mouse click and key board activation  using TAB and ENTER. The responsive layout also remain usable with narrow screen. There are no JavaScript errors to report.
