//------------------------------------//
// Smartphone Addiction Scale Header
//------------------------------------//
var sas_header = {
  data: {
    trial_id: "sas_header",
},
    type: jsPsychInstructions,
    pages: function(){
      pageOne =  "<p><div style ='line-height: 1.25; font-size:4vw;'><b>Smartphone Addiction Scale (Short Version)</b></div></p>"
     return [pageOne]
  },
  show_clickable_nav: true,
  css_classes: ['custom_padding'],
}


//------------------------------------//
// Smartphone Addiction Scale
//------------------------------------//
var sas = {
  data: {
    trial_id: "sas"
},
  type: jsPsychSurvey,
  survey_json: {
  showQuestionNumbers: false,
  title: "Thinking about your smartphone use, please indicate the degree to which you agree with each of the following statements.",
  completeText: 'Next',
  elements:
    [
      {
        type: 'radiogroup',
        title: "I have missed planned work due to smartphone use", 
        name: 'MTES_SAS_MissedPlans', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      }, 
      {
        type: 'radiogroup',
        title: "I have a hard time concentrating in class, while doing assignments, or while working due to smartphone use", 
        name: 'MTES_SAS_Concentrating', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I feel pain in my wrists or at the back of my neck while using a smartphone", 
        name: 'MTES_SAS_Pain', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I can't stand not having my smartphone", 
        name: 'MTES_SAS_Separation', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I feel impatient and unsettled when I am not holding my smartphone", 
        name: 'MTES_SAS_Impatient', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I have my smartphone in my mind even when I am not using it", 
        name: 'MTES_SAS_Thoughts', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I will never give up using my smartphone, even when my daily life is already greatly affected by it", 
        name: 'MTES_SAS_Addiction', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I constantly check my smartphone so as not to miss messages or something posted on social media", 
        name: 'MTES_SAS_FOMO', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "I use my smartphone for longer periods than I intend", 
        name: 'MTES_SAS_Time', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
      {
        type: 'radiogroup',
        title: "The people around me tell me that I use my smartphone too much", 
        name: 'MTES_SAS_Social', 
        choices: ['Strongly Disagree', 'Disagree', 'Weakly Disagree', 'Weakly Agree', 'Agree', 'Strongly Agree'], 
        isRequired: true,
        colCount: 0
      },
  ],
},
};



//------------------------------------//
// Smartphone Addiction Scale Timeline
//------------------------------------//
var sas_timeline = {
      timeline: [sas_header, sas]
};