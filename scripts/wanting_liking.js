//------------------------------------//
// wanting_liking Header
//------------------------------------//
var wanting_liking_header = {
  data: {
    trial_id: "wanting_liking_header",
},
    type: jsPsychInstructions,
    pages: function(){
      pageOne =  "<p><div style ='line-height: 1.25; font-size:4vw;'><b>Scrolling and Doomscrolling 'Wanting'/'Liking'</b></div></p>"
     return [pageOne]
  },
  show_clickable_nav: true,
  css_classes: ['custom_padding'],
}

//------------------------------------//
// Wanting/Liking for scrolling
//------------------------------------//
var wanting_liking_scrolling = {
  data: {
    trial_id: "wanting_liking_scrolling"
},
  type: jsPsychSurvey,
  survey_json: {
  showQuestionNumbers: false,
  title: "The following questions will ask about your experiences when scrolling on social media.",
  completeText: 'Next',
  elements:
    [
      {
        type: 'radiogroup',
        title: "How much do you enjoy scrolling on social media?", 
        name: 'self_enjoy_scrolling', 
        choices: ['Strongly do not enjoy', 'Do not enjoy', 'Somewhat enjoy', 'Enjoy', 'Strongly enjoy'], 
        isRequired: true,
        colCount: 0
      }, 
      {
        type: 'radiogroup',
        title: "How much do you think the average person enjoys scrolling on social media?", 
        name: 'others_enjoy_scrolling', 
        choices: ['Strongly do not enjoy', 'Do not enjoy', 'Somewhat enjoy', 'Enjoy', 'Strongly enjoy'], 
        isRequired: true,
        colCount: 0
      }, 
      {
        type: 'radiogroup',
        title: "How much do you feel the urge to scroll on social media?", 
        name: 'self_urge_scrolling', 
        choices: ['Not at all', 'Weakly', 'Somewhat', 'Moderately', 'Strongly'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "How much do you think the average person feels the urge to scroll on social media?", 
        name: 'others_urge_scrolling', 
        choices: ['Not at all', 'Weakly', 'Somewhat', 'Moderately', 'Strongly'], 
        isRequired: true,
        colCount: 0
      },
  ],
},
};



//------------------------------------//
// Scrolling time report
//------------------------------------//
var scrolling_time_report = {
  data: {
    trial_id: "scrolling_time_report"
},
  type: jsPsychSurvey,
  survey_json: {
  title: "The following questions ask about your social media scrolling behavior.",
  showQuestionNumbers: false,
  completeText: 'Next',
  elements:
    [
      {
        type: 'html',
        html: "<p><div style ='font-size:1.5vw; line-height: 1.5em;'><b>In general, how much time do you spend scrolling on social media in a single day?</b></div></p>" +
        "<p><div style ='font-size:1.5vw; line-height: 1.5em;'>Example: __ hours and __ minutes</div></p>",
        name: 'scrolling_time_estimate_html',
      },
      {
        type: 'text',
        title: "Hours", 
        name: 'scrolling_time_estimate_hours',
        placeholder: "Enter hours in whole numbers only (e.g., 3, 14)", 
        size: 30, 
        isRequired: true,
        inputType: "number",
        min: 0,
      },
            {
        type: 'text',
        title: "Minutes", 
        name: 'scrolling_time_estimate_minutes',
        placeholder: "Enter minutes in whole numbers only (e.g., 3, 14)", 
        size: 30, 
        isRequired: true,
        inputType: "number",
        min: 0,
      },
      {
        type: 'html',
        html: "<p><div style ='font-size:1.5vw; line-height: 1.5em;'><b>In the past month, what is the maximum amount of time you have spent scrolling on social media in a single day?</b></div></p>" +
        "<p><div style ='font-size:1.5vw; line-height: 1.5em;'>Example: __ hours and __ minutes</div></p>",
        name: 'scrolling_max_time_html',
      },
      {
        type: 'text',
        title: "Hours", 
        name: 'scrolling_max_time_hours',
        placeholder: "Enter hours in whole numbers only (e.g., 3, 14)", 
        size: 30, 
        isRequired: true,
        inputType: "number",
        min: 0,
      },
            {
        type: 'text',
        title: "Minutes", 
        name: 'scrolling_max_time_minutes',
        placeholder: "Enter minutes in whole numbers only (e.g., 3, 14)", 
        size: 30, 
        isRequired: true,
        inputType: "number",
        min: 0,
      },
  ],
},
};


//-------------------------------------------------------------//
// Wanting/Liking for doomscrolling & doomscrolling time report
//-------------------------------------------------------------//
var wanting_liking_doomscrolling = {
  data: {
    trial_id: "wanting_liking_doomscrolling"
  },
  type: jsPsychSurvey,
  survey_json: {
    showQuestionNumbers: false,
    title: 'The following questions will ask about doomscrolling. We define doomscrolling as "persistent consumption of timely negative information at the expense of well-being and mental health". Please keep this definition in mind while completing the following questions',
    completeText: 'Next',
    pages: [

      // --- Page 1: Endorsement and Time Distribution Slider ---
      {
        name: "doomscrolling_endorsement_and_distribution_page1",
        elements:
          [
            /*Doomscrolling frequency question*/
            {
              type: 'radiogroup',
              title: "How often do you engage in doomscrolling?",
              name: 'doomscrolling_frequency',
              choices: ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)', 'Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)'],
              isRequired: true,
              colCount: 1
            },
          ]
        },
 

      // --- Page 2: Urge/Enjoy Questions ---
      {
        name: "doomscrolling_urge_enjoy_page2",
        elements: [
            /*Urge/enjoy questions if participants Did endorse Doomscrolling*/
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
              type: 'radiogroup',
              title: "How much do you enjoy doomscrolling on social media?",
              name: 'self_enjoy_doomscrolling.yes',
              choices: ['Strongly do not enjoy', 'Do not enjoy', 'Somewhat enjoy', 'Enjoy', 'Strongly enjoy'],
              isRequired: true,
              colCount: 0
            },
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
              type: 'radiogroup',
              title: "How much do you think the average person enjoys doomscrolling on social media?",
              name: 'others_enjoy_doomscrolling.yes',
              choices: ['Strongly do not enjoy', 'Do not enjoy', 'Somewhat enjoy', 'Enjoy', 'Strongly enjoy'],
              isRequired: true,
              colCount: 0
            },
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
              type: 'radiogroup',
              title: "How much do you feel the urge to doomscroll on social media?",
              name: 'self_urge_doomscrolling.yes',
              choices: ['Not at all', 'Weakly', 'Somewhat', 'Moderately', 'Strongly'],
              isRequired: true,
              colCount: 0
            },
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
              type: 'radiogroup',
              title: "How much do you think the average person feels the urge to doomscroll on social media?",
              name: 'others_urge_doomscrolling.yes',
              choices: ['Not at all', 'Weakly', 'Somewhat', 'Moderately', 'Strongly'],
              isRequired: true,
              colCount: 0
            },


            /*Urge/enjoy questions if participants did NOT endorse Doomscrolling*/
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
              type: 'radiogroup',
              title: "Even though you never or rarely doomscroll, please provide an estimate of how much you think you would enjoy doomscrolling on social media.",
              name: 'self_enjoy_doomscrolling.no',
              choices: ['Strongly do not enjoy', 'Do not enjoy', 'Somewhat enjoy', 'Enjoy', 'Strongly enjoy'],
              isRequired: true,
              colCount: 0
            },
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
              type: 'radiogroup',
              title: "Even though you never or rarely doomscroll, please provide an estimate of how much you think the average person enjoys doomscrolling on social media.",
              name: 'others_enjoy_doomscrolling.no',
              choices: ['Strongly do not enjoy', 'Do not enjoy', 'Somewhat enjoy', 'Enjoy', 'Strongly enjoy'],
              isRequired: true,
              colCount: 0
            },
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
              type: 'radiogroup',
              title: "Even though you never or rarely doomscroll, please provide an estimate of how much you think you would feel the urge to doomscroll on social media.",
              name: 'self_urge_doomscrolling.no',
              choices: ['Not at all', 'Weakly', 'Somewhat', 'Moderately', 'Strongly'],
              isRequired: true,
              colCount: 0
            },
            {
              visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
              type: 'radiogroup',
              title: "Even though you never or rarely doomscroll, please provide an estimate of how much you think the average person feels the urge to doomscroll on social media.",
              name: 'others_urge_doomscrolling.no',
              choices: ['Not at all', 'Weakly', 'Somewhat', 'Moderately', 'Strongly'],
              isRequired: true,
              colCount: 0
            }
        ]
      },


      // --- Page 3: Time Questions ---
      {
        name: "doomscrolling_time_estimates_page3",
        elements: [
          /*Time questions if participants DID endorse Doomscrolling*/
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
            type: 'html',
            html: "<p><div style ='font-size:1.5vw; line-height: 1.5em;'><b>In general, how much time do you spend doomscrolling on social media in a single day?</b></div></p>" +
                  "<p><div style ='font-size:1.5vw; line-height: 1.5em;'>Example: __ hours and __ minutes</div></p>",
            name: 'doomscrolling_time_estimate_header_yes',
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
            type: 'text',
            title: "Hours",
            name: 'doomscrolling_time_estimate_hours.yes',
            placeholder: "Enter hours in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
            type: 'text',
            title: "Minutes",
            name: 'doomscrolling_time_estimate_minutes.yes',
            placeholder: "Enter minutes in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
            type: 'html',
            html: "<p><div style ='font-size:1.5vw; line-height: 1.5em;'><b>In the past month, what is the maximum amount of time you have spent doomscrolling on social media in a single day?</b></div></p>" +
                  "<p><div style ='font-size:1.5vw; line-height: 1.5em;'>Example: __ hours and __ minutes</div></p>",
            name: 'doomscrolling_max_time_header.yes',
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
            type: 'text',
            title: "Hours",
            name: 'doomscrolling_max_time_hours.yes',
            placeholder: "Enter hours in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Occasionally (Multiple times per month)', 'Often (Multiple times per week)', 'Daily (At least once per day)', 'Very often (Multiple times per day)']",
            type: 'text',
            title: "Minutes",
            name: 'doomscrolling_max_time_minutes.yes',
            placeholder: "Enter minutes in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },


          /* Time questions if participants did NOT endorse Doomscrolling*/
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
            type: 'html',
            html: "<p><div style ='font-size:1.5vw; line-height: 1.5em;'><b>Even though you never or rarely doomscroll, please provide an estimate of how much time you think you would spend doomscrolling on social media in a single day in general.</b></div></p>" +
                  "<p><div style ='font-size:1.5vw; line-height: 1.5em;'>Example: __ hours and __ minutes</div></p>",
            name: 'doomscrolling_time_estimate_header.no',
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
            type: 'text',
            title: "Hours",
            name: 'doomscrolling_time_estimate_hours.no',
            placeholder: "Enter hours in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
            type: 'text',
            title: "Minutes",
            name: 'doomscrolling_time_estimate_minutes.no',
            placeholder: "Enter minutes in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
            type: 'html',
            html: "<p><div style ='font-size:1.5vw; line-height: 1.5em;'><b>Even though you never or rarely doomscroll, please provide an estimate of the maximum amount of time you think you would spend doomscrolling on social media in a single day in the past month.</b></div></p>" +
                  "<p><div style ='font-size:1.5vw; line-height: 1.5em;'>Example: __ hours and __ minutes</div></p>",
            name: 'doomscrolling_max_time_header.no',
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
            type: 'text',
            title: "Hours",
            name: 'doomscrolling_max_time_hours.no',
            placeholder: "Enter hours in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
          {
            visibleIf: "{doomscrolling_frequency} anyof ['Never (I have never engaged in doomscrolling)', 'Rarely (A few times a year or less)']",
            type: 'text',
            title: "Minutes",
            name: 'doomscrolling_max_time_minutes.no',
            placeholder: "Enter minutes in whole numbers only (e.g., 3, 14)",
            size: 30,
            isRequired: true,
            inputType: "number",
            min: 0,
          },
        ]
      }
    ]
  }
}



//------------------------------------//
// Wanting/Liking Timeline
//------------------------------------//
var wanting_liking_timeline = {
      timeline: [wanting_liking_header, wanting_liking_scrolling, scrolling_time_report, wanting_liking_doomscrolling]
};