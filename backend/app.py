from flask import Flask, request, jsonify
from flask_cors import CORS
from calculator import calculate

app = Flask(__name__)
CORS(app)

@app.route('/calculate',methods=['POST'])
def calculate_route():
    data=request.get_json()

    try:
        num1=float(data['num1'])
        num2=float(data['num2'])
        operator=data['operator']

        result=calculate(num1,num2,operator)
        return jsonify({'result': result})
    except ValueError as e:
        return jsonify({'error': str(e)}),400
if __name__=='__main__':
    app.run(debug=True, port=5000)
