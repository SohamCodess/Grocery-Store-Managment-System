from flask import Flask, render_template

# Change this to match the path of your templates folder
app = Flask(__name__, template_folder='../template')

@app.route('/')
def home():
    return render_template('title.html')

if __name__ == '__main__':
    app.run(debug=True)