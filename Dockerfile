# Use an official Node.js runtime as a parent image
FROM node:24.2.0-alpine

# Install curl and CA certificates
RUN apk add --no-cache curl ca-certificates

# Copy your custom CA certificates into the container
COPY ./certs/*.crt /usr/local/share/ca-certificates/

# Update CA certificates
RUN update-ca-certificates

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port your app runs on
EXPOSE 8084

# Define the environment variables (optional, can also use .env files)
ENV NODE_ENV=production

# Start the application
CMD ["npm", "start"]