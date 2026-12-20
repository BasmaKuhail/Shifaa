/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", 
    "./pages/**/*.{ts,tsx}",    // Pages Router
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        fontFamily: {
            sans: ['Tajawal', 'ui-sans-serif', 'system-ui'],
        },
        colors: {
          blue:{
            1100: "#123342", //border darck blue
            1000: "#329CCB",
            900: '#266F8F', // dark blue for text
            800: '#174356',
            700: '#1E576F',
            600: '#174356',
            500: '#2A7A9D', // petrol blue
            400: '#5595B1',
            300: '#70A6BD', 
            200: '#99D4EE',
            100: '#E5F7FF', 
            80: "#BFE9FF",
            70: '#EFF8FC' ,
            50: '#FFFFFF',
          },
          black: {
            700: "#454545", //text darker black
            600: "#323130", //text black 
            500: "#727272", //text gray
            400: "#737373", //text darker gray
            200:"#C9C9C9", //border gray
            100: "#F6F6F6", //input background gray 
            50:"#DFDFDF", //border lighter gray
            10:"#F4F4F4", //notifications bg
          },
          accepted: '#9CE2A2',
          pending: '#FFE381',
          rejected: '#FC9E9E',
          unread: '#C0CADB',
          textInputCorrect: '#1A71F6',
          textInputWrong: '#FF1F1F',
          online: '#23A149', //green
          red: "#EA3030", //red
          perpol:{
            100:"#F7F2FF",
            200:"#934DFC",
          },
            
          bg :{
            Success: "var(--alert-success-bg)",
            Warning: "var(--alert-warning-bg)",
            Error: "var(--alert-error-bg)",
            Hint: "var(--alert-hint-bg)",
          },
          border : {
            Success: "var(--alert-success-border)",
            Warning: "var(--alert-warning-border)",
            Error: "var(--alert-error-border)",
            Hint: "var(--alert-hint-border)",
          }
        },
        fontSize: {
            'xxs': '0.563rem',
            'xs': '0.625rem', //10px
            'sm': '1rem', // 16px
            'md': '1.313rem',
            'lg': '1.5rem', // 24px
            'xl': '2.250rem',  
            'xxl': '2.938rem',
            '12px': '0.75rem', //12px
            'inpt': '0.875rem', //14px
            'title': '2.25rem', //36px
            'btn': "1.125rem", //18px
            '47px': "2.9375rem", //47px
            '64px': "4rem",
            "21px": "1.3125rem", //21px
            "27px":"1.688rem", //title mobile
        },
        // Surface and text colors follow the active theme; brand colors stay unchanged.
        backgroundColor: {
            white: "var(--surface)",
            lightBlue: "var(--surface-light-blue)",
            blue: {
              50: "var(--surface)",
              70: "var(--surface-subtle)",
              100: "var(--surface-blue)",
            },
            black: {
              10: "var(--surface-muted)",
              50: "var(--surface-border)",
              100: "var(--surface-muted)",
              200: "var(--surface-border-strong)",
            },
        },
        textColor: {
            black: {
              400: "var(--text-muted)",
              500: "var(--text-muted)",
              600: "var(--foreground)",
              700: "var(--text-strong)",
            },
            blue: {
              600: "var(--text-blue-deep)",
              800: "var(--text-blue-deep)",
              900: "var(--text-blue)",
              1100: "var(--text-blue-deep)",
            },
        },
        borderColor: {
            black: {
              50: "var(--surface-border)",
              200: "var(--surface-border-strong)",
            },
        },
        borderRadius: {
            'sm': '5px',
            'normal': '10px',
            'btn': '999px',
            'inpt': '12px',
        },
    },
  },
  plugins: [],
}
